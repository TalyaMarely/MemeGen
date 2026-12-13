'use strict'

function renderGallery() {
    const imgs = getImgs()

    const strHTMLs = imgs.map(img => `
        <img src="${img.url}"
             alt="Meme ${img.id}"
             onclick="onImgSelect(${img.id})">
    `)

    document.querySelector('.gallery-container').innerHTML = strHTMLs.join('')
}

function onImgSelect(imgId) {
    setImg(imgId)
    onShowEditor()
    renderMeme()
}

function renderSavedMemes() {
    const memes = getSavedMemes()
    const elContainer = document.querySelector('.saved-memes-container')

    if (!memes.length) {
        elContainer.innerHTML = '<p>No saved memes yet</p>'
        return
    }

    const strHTMLs = memes.map(meme => `
        <article class="saved-meme">
            <img src="${meme.dataUrl}"
                 alt="Saved meme"
                 onclick="onEditSavedMeme('${meme.id}')">

            <button onclick="onDeleteSavedMeme('${meme.id}')">
                Delete
            </button>
        </article>
    `)

    elContainer.innerHTML = strHTMLs.join('')
}

function onEditSavedMeme(memeId) {
    loadMeme(memeId)
    onShowEditor()
    renderMeme()
}

function onDeleteSavedMeme(memeId) {
    deleteSavedMeme(memeId)
    renderSavedMemes()
}