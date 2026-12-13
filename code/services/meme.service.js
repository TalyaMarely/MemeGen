'use strict'

const gImgs = [
    { id: 1, url: 'img/square/1.jpg', keywords: ['funny', 'politics', 'trump'] },
    { id: 2, url: 'img/square/2.jpg', keywords: ['dogs', 'cute', 'animals'] },
    { id: 3, url: 'img/square/3.jpg', keywords: ['baby', 'dogs', 'cute'] },
    { id: 4, url: 'img/square/4.jpg', keywords: ['cat', 'animals', 'cute'] },
    { id: 5, url: 'img/square/5.jpg', keywords: ['baby', 'funny', 'success'] },
    { id: 6, url: 'img/square/6.jpg', keywords: ['funny', 'aliens'] },
    { id: 7, url: 'img/square/7.jpg', keywords: ['baby', 'surprise', 'funny'] },
    { id: 8, url: 'img/square/8.jpg', keywords: ['funny', 'movies'] },
    { id: 9, url: 'img/square/9.jpg', keywords: ['baby', 'laugh', 'funny'] },
    { id: 10, url: 'img/square/10.jpg', keywords: ['politics', 'obama', 'laugh'] },
    { id: 11, url: 'img/square/11.jpg', keywords: ['sports', 'funny'] },
    { id: 12, url: 'img/square/12.jpg', keywords: ['funny', 'celebrity'] },
    { id: 13, url: 'img/square/13.jpg', keywords: ['movies', 'drinks', 'celebrity'] },
    { id: 14, url: 'img/square/14.jpg', keywords: ['movies', 'matrix'] },
    { id: 15, url: 'img/square/15.jpg', keywords: ['movies', 'funny'] },
    { id: 16, url: 'img/square/16.jpg', keywords: ['movies', 'funny'] },
    { id: 17, url: 'img/square/17.jpg', keywords: ['politics', 'putin'] },
    { id: 18, url: 'img/square/18.jpg', keywords: ['comics', 'movies', 'funny'] }
]

const STORAGE_KEY = 'savedMemesDB'

let gSavedMemes = loadFromStorage(STORAGE_KEY) || []
let gFilterBy = ''

const gKeywordSearchCountMap = {
    funny: 12,
    movies: 20,
    dogs: 14,
    drinks: 16,
    baby: 24,
    politics: 10,
    animals: 10,
    cute: 8,
    comics: 8,
    laugh: 6,
    cat: 6,
    celebrity: 5
}

const gRandomTexts = [
    'Forgot to save my code',
    'It works on my computer',
    'Just one more episode',
    'I need coffee',
    'The weekend is over',
    'Everything is fine',
    'Just one more bug',
    'CTRL + S'
]

const gStickers = [
    '😂', '❤️', '🔥', '😍', '😎', '😭',
    '💩', '👑', '🐶', '🧜🏻‍♀️', '👻', '💀',
    '😱', '🤡', '🍕', '⭐', '💅', '🤯'
]

let gMeme = {
    selectedImgId: 1,
    selectedLineIdx: 0,
    lines: [
        createLine('Enter your text', 50),
        createLine('', 450)
    ]
}

function createLine(txt, y = 250, size = 40) {
    return {
        txt,
        size,
        color: '#ffffff',
        strokeColor: '#000000',
        font: 'Impact',
        align: 'center',
        x: 250,
        y
    }
}

function getImgs() {
    if (!gFilterBy) return gImgs

    return gImgs.filter(img =>
        img.keywords.some(keyword => keyword.includes(gFilterBy))
    )
}

function getImgById(imgId) {
    return gImgs.find(img => img.id === imgId)
}

function getMeme() {
    return gMeme
}

function setImg(imgId) {
    gMeme.selectedImgId = imgId
}

function resetMeme(imgId) {
    gMeme = {
        selectedImgId: imgId,
        selectedLineIdx: 0,
        lines: [
            createLine('Enter your text', 50),
            createLine('', 450)
        ]
    }
}

function getSelectedLine() {
    return gMeme.lines[gMeme.selectedLineIdx]
}

function setSelectedLine(lineIdx) {
    gMeme.selectedLineIdx = lineIdx
}

function setLineTxt(txt) {
    const line = getSelectedLine()

    if (!line) return

    line.txt = txt
}

function setColor(color) {
    const line = getSelectedLine()

    if (!line) return

    line.color = color
}

function setStrokeColor(color) {
    const line = getSelectedLine()

    if (!line) return

    line.strokeColor = color
}

function changeFontSize(diff) {
    const line = getSelectedLine()

    if (!line) return

    line.size = Math.max(10, line.size + diff)
}

function setFont(font) {
    const line = getSelectedLine()

    if (!line) return

    line.font = font
}

function setAlign(align) {
    const line = getSelectedLine()

    if (!line) return

    line.align = align

    if (align === 'left') line.x = 20
    if (align === 'center') line.x = 250
    if (align === 'right') line.x = 480
}

function moveLine(diff) {
    const line = getSelectedLine()

    if (!line) return

    line.y += diff
}

function addLine() {
    const line = createLine('New text')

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

    gMeme.selectedLineIdx = Math.max(
        0,
        Math.min(gMeme.selectedLineIdx, gMeme.lines.length - 1)
    )
}

function moveSelectedLine(dx, dy) {
    const line = getSelectedLine()

    if (!line) return

    line.x += dx
    line.y += dy
}

function saveMeme(dataUrl) {
    const savedMeme = {
        id: crypto.randomUUID(),
        meme: structuredClone(gMeme),
        dataUrl
    }

    const savedMemes = [...gSavedMemes, savedMeme]

    saveToStorage(STORAGE_KEY, savedMemes)

    gSavedMemes = savedMemes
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
    const savedMemes = gSavedMemes.filter(meme => meme.id !== memeId)

    saveToStorage(STORAGE_KEY, savedMemes)

    gSavedMemes = savedMemes
}

function setFilterBy(value) {
    gFilterBy = value.toLowerCase().trim()
}

function getKeywordSearchCountMap() {
    return gKeywordSearchCountMap
}

function increaseKeywordCount(keyword) {
    gKeywordSearchCountMap[keyword] =
        (gKeywordSearchCountMap[keyword] || 0) + 1
}

function getKeywords() {
    return [...new Set(gImgs.flatMap(img => img.keywords))]
}

function createRandomMeme() {
    const imgIdx = Math.floor(Math.random() * gImgs.length)
    const txtIdx = Math.floor(Math.random() * gRandomTexts.length)

    gMeme = {
        selectedImgId: gImgs[imgIdx].id,
        selectedLineIdx: 0,
        lines: [
            createLine(gRandomTexts[txtIdx], 50, 30)
        ]
    }
}

function getStickers() {
    return gStickers
}

function addSticker(sticker) {
    const line = createLine(sticker, 250, 60)

    line.font = 'Arial'
    line.isSticker = true

    gMeme.lines.push(line)
    gMeme.selectedLineIdx = gMeme.lines.length - 1
}