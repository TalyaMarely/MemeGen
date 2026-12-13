'use strict'

const gImgs = []

for (let i = 1; i <= 18; i++) {
    gImgs.push({
        id: i,
        url: `img/square/${i}.jpg`,
        keywords: []
    })
}

function getImgs() {
    return gImgs
}

let gMeme = {
    selectedImgId: 1,
    selectedLineIdx: 0,
    lines: [
        {
            txt: 'Enter your text',
            size: 40,
            color: '#ffffff',
            strokeColor: '#000000',
            font: 'Impact',
            align: 'center',
            x: 250,
            y: 50
        }
    ]
}

function getMeme() {
    return gMeme
}

function setImg(imgId) {
    gMeme.selectedImgId = imgId
}

function setLineTxt(txt) {
    gMeme.lines[gMeme.selectedLineIdx].txt = txt
}

function getImgById(imgId) {
    return gImgs.find(img => img.id === imgId)
}