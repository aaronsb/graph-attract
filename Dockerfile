# Static site on Cloud Run: nginx serving one directory, scaling to zero.
# 1.30 is nginx's current stable branch; the tag follows its patch releases.
FROM nginx:1.30-alpine

# The nginx entrypoint renders /etc/nginx/templates/*.template through envsubst.
# The filter pins substitution to these three names, so $host / $uri / $request_uri
# reach the config intact.
ENV NGINX_ENVSUBST_FILTER="^(PORT|CANONICAL_HOST|REDIRECT_HOSTS)$"

# Defaults for local runs; Cloud Run overrides PORT and the deploy sets the hosts.
ENV PORT=8080 \
    CANONICAL_HOST=graph-attract.io \
    REDIRECT_HOSTS="www.graph-attract.io"

COPY nginx/default.conf.template /etc/nginx/templates/default.conf.template
# Drop the stock server config and the stock error page from the web root.
RUN rm -f /etc/nginx/conf.d/default.conf /usr/share/nginx/html/50x.html /usr/share/nginx/html/index.html

COPY site/ /usr/share/nginx/html/

EXPOSE 8080
