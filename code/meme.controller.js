'use strict'

let gElCanvas
let gCtx

function initCanvas() {
    gElCanvas = document.querySelector('#meme-canvas')
    gCtx = gElCanvas.getContext('2d')
}

function renderMeme() {
    const meme = getMeme()
    const img = getImgById(meme.selectedImgId)

    const elImg = new Image()
    elImg.src = img.url

    elImg.onload = () => {
        gCtx.clearRect(0, 0, gElCanvas.width, gElCanvas.height)

        gCtx.drawImage(elImg, 0, 0, gElCanvas.width, gElCanvas.height)

        meme.lines.forEach(line => drawText(line))
    }
}

function drawText(line) {
    gCtx.font = `${line.size}px ${line.font}`
    gCtx.textAlign = line.align
    gCtx.textBaseline = 'middle'
    gCtx.fillStyle = line.color
    gCtx.strokeStyle = line.strokeColor
    gCtx.lineWidth = 2

    gCtx.strokeText(line.txt, line.x, line.y)
    gCtx.fillText(line.txt, line.x, line.y)
}

function onSetLineTxt(txt) {
    setLineTxt(txt)
    renderMeme()
}

function onSetColor(color) {
    if (!getSelectedLine()) return

    setColor(color)
    renderMeme()
}

function onSetStrokeColor(color) {
    if (!getSelectedLine()) return

    setStrokeColor(color)
    renderMeme()
}

function onChangeFontSize(diff) {
    if (!getSelectedLine()) return

    changeFontSize(diff)
    renderMeme()
}

function onSetFont(font) {
    if (!getSelectedLine()) return

    setFont(font)
    renderMeme()
}

function onSetAlign(align) {
    if (!getSelectedLine()) return

    setAlign(align)
    renderMeme()
}

function onMoveLine(diff) {
    if (!getSelectedLine()) return

    moveLine(diff)
    renderMeme()
}

function onAddLine() {
    addLine()
    updateEditorControls()
    renderMeme()
}

function onSwitchLine() {
    switchLine()
    updateEditorControls()
    renderMeme()
}

function onDeleteLine() {
    deleteLine()
    updateEditorControls()
    renderMeme()
}

function updateEditorControls() {
    const line = getSelectedLine()
    const elInput = document.querySelector('.meme-text')

    elInput.value = line ? line.txt : ''
    elInput.disabled = !line

    if (!line) return

    document.querySelector('.text-controls select').value = line.font

    document.querySelector('[oninput="onSetColor(this.value)"]').value = line.color

    document.querySelector('[oninput="onSetStrokeColor(this.value)"]').value = line.strokeColor
}