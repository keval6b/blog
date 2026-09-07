hugo := "docker run --rm -it -v $PWD:/src -p 1313:1313 hugomods/hugo:exts"

dev:
    {{hugo}} server -DF --bind 0.0.0.0
build:
    rm -rf public
    {{hugo}} --minify --gc
deploy: build
    aws s3 sync --delete public s3://661355305324-website
    aws cloudfront create-invalidation --distribution-id EX9M163DAY7S0 --paths "/*" --no-cli-pager
update:
    {{hugo}} mod get -u
new name:
    {{hugo}} new content/posts/{{name}}.md
