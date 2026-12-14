'use strict'

function onInit() {
    initCanvas()
    renderGallery()
    renderKeywords()
    renderSearchOptions()
    renderStickers()

    window.matchMedia('(max-width: 900px)')
        .addEventListener('change', onStickerLayoutChange)
}

function hidePages() {
    document.querySelector('.gallery-page').hidden = true
    document.querySelector('.editor-page').hidden = true
    document.querySelector('.saved-memes-page').hidden = true
    document.querySelector('.main-nav').classList.remove('open')
}

function onShowGallery() {
    hidePages()

    document.querySelector('.gallery-page').hidden = false

    setActiveNav('.gallery-nav')
}

function onShowEditor() {
    hidePages()

    document.querySelector('.editor-page').hidden = false

    setActiveNav('.gallery-nav')
    updateEditorControls()
}

function onShowSavedMemes() {
    hidePages()

    document.querySelector('.saved-memes-page').hidden = false

    setActiveNav('.memes-nav')
    renderSavedMemes()
}

function setActiveNav(selector) {
    const elBtns = document.querySelectorAll('.main-nav button')

    elBtns.forEach(elBtn => elBtn.classList.remove('active'))

    document.querySelector(selector).classList.add('active')
}

function onToggleMenu() {
    document.querySelector('.main-nav').classList.toggle('open')
}

function onStickerLayoutChange() {
    gStickerPage = 0
    renderStickers()
}