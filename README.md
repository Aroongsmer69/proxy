# bypath

## Run locally
    npm install
    npm start        # http://localhost:3030  (service workers work on localhost)

## Games
Edit the `files` list (and `GAME_BASE`, the jsDelivr folder) in `public/games.js`.
`public/names.js` maps file names to display names (`customNames`); anything not listed is
auto-formatted by `formatGameName()`. Each file becomes a card on the Games page; clicking it fetches `<name>.html` from the CDN
and embeds it in the current tab of the site.

## Deploy (Oracle Ubuntu)
See the steps in the chat / below.

    curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
    sudo apt install -y nodejs git caddy
    sudo npm i -g pm2
    git clone https://github.com/YOU/bypath.git && cd bypath
    npm install
    pm2 start server.js --name bypath && pm2 save && pm2 startup

Caddyfile (`/etc/caddy/Caddyfile`):

    yourdomain.com {
        reverse_proxy localhost:3030
    }
