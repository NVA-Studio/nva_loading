-- nva_loading by NVA Studio (https://nva-studio.store)
-- Free resource, NVA Studio Free Resource License: no reselling, re-uploading or removing credits. See LICENSE.

fx_version 'cerulean'
game 'gta5'
lua54 'yes'

name 'nva_loading'
author 'NVA Studio'
description 'Modern FiveM Loading Screen'
version '1.1.0'

loadscreen 'html/index.html'
loadscreen_cursor 'yes'
loadscreen_manual_shutdown 'yes'

files {
    'html/index.html',
    'html/config.js',
    'html/lang.js',
    'html/style.css',
    'html/app.js',
    'html/backgrounds/*',
    'html/music/*'
}

client_script 'client.lua'
server_script 'server.lua'
