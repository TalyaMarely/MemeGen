'use strict'

function onInit() {
    initCanvas()
    renderGallery()
    renderKeywords()
    renderSearchOptions()
    renderStickers()
}

function hidePages() {
    document.querySelector('.gallery-page').hidden = true
    document.querySelector('.editor-page').hidden = true
    document.querySelector('.saved-memes-page').hidden = true
    document.querySelector('.about-page').hidden = true
    document.querySelector('.main-nav').classList.remove('open')
}

function onShowGallery() {
    hidePages()
    document.querySelector('.gallery-page').hidden = false
}

function onShowEditor() {
    hidePages()
    document.querySelector('.editor-page').hidden = false
    updateEditorControls()
}

function onShowSavedMemes() {
    hidePages()

    document.querySelector('.saved-memes-page').hidden = false

    renderSavedMemes()
}

function onShowAbout() {
    hidePages()
    document.querySelector('.about-page').hidden = false
}

function onToggleMenu() {
    document.querySelector('.main-nav').classList.toggle('open')
}