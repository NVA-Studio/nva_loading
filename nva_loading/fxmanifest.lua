fx_version 'cerulean'
game 'gta5'
lua54 'yes'

name 'nva_loading'
author 'NVA Studio'
description 'Modern Frosted-Glass FiveM Loading Screen with Music Player & Tabs'
version '1.0.0'

loadscreen 'html/index.html'
loadscreen_cursor 'yes'
loadscreen_manual_shutdown 'yes'

files {
    'html/index.html',
    'html/config.js',
    'html/style.css',
    'html/app.js',
    'html/backgrounds/*',
    'html/music/*'
}

client_script 'client.lua'
