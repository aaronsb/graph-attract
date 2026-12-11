#!/usr/bin/env bash
# Porkbun DNS API v3 client.
#
# Credentials come from .env.porkbun (git-ignored). Create a key pair at
# https://porkbun.com/account/api and enable API ACCESS on each domain at
# https://porkbun.com/account/domainsSpeedy — the toggle is per-domain and off
# by default, so a valid key still returns errors until it is on.
#
#   ./scripts/porkbun.sh ping                        credential + connectivity check
#   ./scripts/porkbun.sh list <domain>               all DNS records
#   ./scripts/porkbun.sh get  <domain> <name> <type> one name+type
#   ./scripts/porkbun.sh set  <domain> <name> <type> <content>...
#   ./scripts/porkbun.sh delete <domain> <name> <type>
#
# <name> is the subdomain, or @ for the apex.
# `set` replaces every existing record of that name+type with the ones given.
# Nothing writes without --apply; the default is a dry run.

source "$(dirname "${BASH_SOURCE[0]}")/lib.sh"

PORKBUN_API="https://api.porkbun.com/api/json/v3"
PORKBUN_TTL="${PORKBUN_TTL:-600}"
APPLY=false

load_porkbun_creds() {
    local env_file="${REPO_ROOT}/.env.porkbun"
    [[ -f "${env_file}" ]] || die "No ${env_file}. Copy .env.porkbun.example and fill it in."
    # shellcheck disable=SC1090
    source "${env_file}"
    [[ -n "${PORKBUN_API_KEY:-}" ]]    || die "PORKBUN_API_KEY missing from .env.porkbun"
    [[ -n "${PORKBUN_SECRET_KEY:-}" ]] || die "PORKBUN_SECRET_KEY missing from .env.porkbun"
    [[ "${PORKBUN_API_KEY}"    == pk1_* ]] || warn "PORKBUN_API_KEY does not start with pk1_"
    [[ "${PORKBUN_SECRET_KEY}" == sk1_* ]] || warn "PORKBUN_SECRET_KEY does not start with sk1_"
}

# pb_call <path> [extra_json] -- POSTs credentials plus any extra fields.
# Credentials go in the body via --data @-, so they never appear in argv or ps output.
pb_call() {
    local path="$1" extra="${2:-{\}}"
    jq -n --arg k "${PORKBUN_API_KEY}" --arg s "${PORKBUN_SECRET_KEY}" --argjson e "${extra}" \
        '{apikey:$k, secretapikey:$s} + $e' \
    | curl -sS --fail-with-body -X POST \
        -H 'Content-Type: application/json' \
        --data @- \
        "${PORKBUN_API}/${path}"
}

pb_check() {
    local resp="$1"
    if [[ "$(jq -r '.status // "ERROR"' <<<"${resp}" 2>/dev/null)" != "SUCCESS" ]]; then
        die "Porkbun API: $(jq -r '.message // "unknown error"' <<<"${resp}" 2>/dev/null || echo "no usable reply")"
    fi
}

cmd_ping() {
    # curl exits non-zero on an HTTP error but still prints Porkbun's reply, so
    # each call is allowed to fail and pb_check reports the message.
    local resp; resp="$(pb_call ping || true)"
    pb_check "${resp}"
    say "Porkbun credentials OK"
    info "Your IP as seen by Porkbun: $(jq -r '.yourIp' <<<"${resp}")"
}

cmd_list() {
    local domain="${1:?domain required}"
    local resp; resp="$(pb_call "dns/retrieve/${domain}" || true)"
    pb_check "${resp}"
    say "${domain}"
    jq -r '.records[] | [.type, (.name), .content, .ttl] | @tsv' <<<"${resp}" \
        | sort -k1,1 -k2,2 | column -t -s $'\t' | sed 's/^/    /'
}

cmd_get() {
    local domain="${1:?domain}" name="${2:?name}" type="${3:?type}"
    local sub=""; [[ "${name}" != "@" ]] && sub="${name}"
    local resp; resp="$(pb_call "dns/retrieveByNameType/${domain}/${type}/${sub}" || true)"
    pb_check "${resp}"
    jq -r '.records[] | [.id, .type, .name, .content] | @tsv' <<<"${resp}" | column -t -s $'\t'
}

cmd_set() {
    local domain="${1:?domain}" name="${2:?name}" type="${3:?type}"; shift 3
    (( $# > 0 )) || die "set needs at least one content value"
    local sub=""; [[ "${name}" != "@" ]] && sub="${name}"
    local label="${name}.${domain}"; [[ "${name}" == "@" ]] && label="${domain}"

    say "${type} ${label}"
    local existing; existing="$(pb_call "dns/retrieveByNameType/${domain}/${type}/${sub}" || echo '{}')"
    if [[ "$(jq -r '.status // "ERROR"' <<<"${existing}")" == "SUCCESS" ]]; then
        local count; count="$(jq -r '.records | length' <<<"${existing}")"
        if (( count > 0 )); then
            info "current:"
            jq -r '.records[] | "      " + .content' <<<"${existing}"
        else
            info "current: (none)"
        fi
    fi
    info "desired:"
    printf '      %s\n' "$@"

    if [[ "${APPLY}" != true ]]; then
        warn "dry run; pass --apply to write"
        return
    fi

    # Replace wholesale: delete the name+type, then create each value.
    # deleteByNameType 404s when nothing is there, which is not an error here.
    pb_call "dns/deleteByNameType/${domain}/${type}/${sub}" >/dev/null 2>&1 || true
    local content resp
    for content in "$@"; do
        resp="$(pb_call "dns/create/${domain}" \
            "$(jq -n --arg n "${sub}" --arg t "${type}" --arg c "${content}" --arg ttl "${PORKBUN_TTL}" \
                '{name:$n, type:$t, content:$c, ttl:$ttl}')" || true)"
        pb_check "${resp}"
        info "  wrote ${content}"
    done
}

cmd_delete() {
    local domain="${1:?domain}" name="${2:?name}" type="${3:?type}"
    local sub=""; [[ "${name}" != "@" ]] && sub="${name}"
    say "Deleting ${type} records for ${name}.${domain}"
    if [[ "${APPLY}" != true ]]; then
        warn "dry run; pass --apply to write"
        return
    fi
    local resp; resp="$(pb_call "dns/deleteByNameType/${domain}/${type}/${sub}" || true)"
    pb_check "${resp}"
    info "deleted"
}

main() {
    local args=()
    for a in "$@"; do
        [[ "${a}" == "--apply" ]] && { APPLY=true; continue; }
        args+=("${a}")
    done
    set -- "${args[@]}"
    local cmd="${1:-ping}"; shift || true

    command -v jq >/dev/null || die "jq is required."
    load_porkbun_creds

    case "${cmd}" in
        ping)   cmd_ping ;;
        list)   cmd_list "$@" ;;
        get)    cmd_get "$@" ;;
        set)    cmd_set "$@" ;;
        delete) cmd_delete "$@" ;;
        *)      die "Unknown command '${cmd}'. Try: ping | list | get | set | delete" ;;
    esac
}

# Only run main when executed directly, so sync-dns.sh can source the functions.
if [[ "${BASH_SOURCE[0]}" == "${0}" ]]; then
    main "$@"
fi
