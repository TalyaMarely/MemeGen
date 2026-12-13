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

function getSelectedLine() {
    return gMeme.lines[gMeme.selectedLineIdx]
}

function setColor(color) {
    getSelectedLine().color = color
}

function setStrokeColor(color) {
    getSelectedLine().strokeColor = color
}

function changeFontSize(diff) {
    const line = getSelectedLine()
    line.size = Math.max(10, line.size + diff)
}

function setFont(font) {
    getSelectedLine().font = font
}

function setAlign(align) {
    const line = getSelectedLine()

    line.align = align

    if (align === 'left') line.x = 20
    if (align === 'center') line.x = 250
    if (align === 'right') line.x = 480
}

function moveLine(diff) {
    const line = getSelectedLine()
    line.y += diff
}

function addLine() {
    const line = {
        txt: 'New text',
        size: 40,
        color: '#ffffff',
        strokeColor: '#000000',
        font: 'Impact',
        align: 'center',
        x: 250,
        y: gMeme.lines.length === 1 ? 450 : 250
    }

    gMeme.lines.push(line)
    gMeme.selectedLineIdx = gMeme.lines.length - 1
}

function switchLine() {
    if (!gMeme.lines.length) return

    gMeme.selectedLineIdx++

    if (gMeme.selectedLineIdx >= gMeme.lines.length) {
        gMeme.selectedLineIdx = 0
    }
}

function deleteLine() {
    if (!gMeme.lines.length) return

    gMeme.lines.splice(gMeme.selectedLineIdx, 1)
    gMeme.selectedLineIdx = 0
}

function setSelectedLine(lineIdx) {
    gMeme.selectedLineIdx = lineIdx
}

function moveSelectedLine(dx, dy) {
    const line = getSelectedLine()

    if (!line) return

    line.x += dx
    line.y += dy
}

const STORAGE_KEY = 'savedMemesDB'

let gSavedMemes = loadFromStorage(STORAGE_KEY) || []

function saveMeme(dataUrl) {
    const savedMeme = {
        id: crypto.randomUUID(),
        meme: structuredClone(gMeme),
        dataUrl: dataUrl
    }

    gSavedMemes.push(savedMeme)

    saveToStorage(STORAGE_KEY, gSavedMemes)
}

function getSavedMemes() {
    return gSavedMemes
}

function loadMeme(memeId) {
    const savedMeme = gSavedMemes.find(meme => meme.id === memeId)

    if (!savedMeme) return

    gMeme = structuredClone(savedMeme.meme)
}

function deleteSavedMeme(memeId) {
    const idx = gSavedMemes.findIndex(meme => meme.id === memeId)

    if (idx === -1) return

    gSavedMemes.splice(idx, 1)

    saveToStorage(STORAGE_KEY, gSavedMemes)
}