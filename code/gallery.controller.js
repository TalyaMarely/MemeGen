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
    console.log('selected image:', imgId)
}