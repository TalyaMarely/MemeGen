'use strict'

let gElCanvas
let gCtx
let gIsDragging = false
let gStartPos
let gRenderId = 0
let gStickerPage = 0

function initCanvas() {
    gElCanvas = document.querySelector('#meme-canvas')
    gCtx = gElCanvas.getContext('2d')

    gElCanvas.addEventListener('pointerdown', onDown)
    gElCanvas.addEventListener('pointermove', onMove)
    gElCanvas.addEventListener('pointerup', onUp)
    gElCanvas.addEventListener('pointercancel', onUp)
    gElCanvas.addEventListener('lostpointercapture', onUp)
}

function renderMeme() {
    const renderId = ++gRenderId
    const meme = getMeme()
    const img = getImgById(meme.selectedImgId)
    const elImg = new Image()

    elImg.onload = () => {
        if (renderId !== gRenderId) return

        gCtx.clearRect(0, 0, gElCanvas.width, gElCanvas.height)

        gCtx.drawImage(elImg, 0, 0, gElCanvas.width, gElCanvas.height)

        meme.lines.forEach(line => drawText(line))

        drawSelectedLine()
    }

    elImg.onerror = () => {
        console.log('image failed to load:', img.url)
    }

    elImg.src = img.url
}

function drawText(line, ctx = gCtx) {
    ctx.font = `${line.size}px ${line.font}`
    ctx.textAlign = line.align
    ctx.textBaseline = 'middle'
    ctx.fillStyle = line.color
    ctx.strokeStyle = line.strokeColor
    ctx.lineWidth = 2

    if (!line.isSticker) {
        ctx.strokeText(line.txt, line.x, line.y)
    }

    ctx.fillText(line.txt, line.x, line.y)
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

function getLineBounds(line) {
    gCtx.font = `${line.size}px ${line.font}`

    const width = Math.max(gCtx.measureText(line.txt).width, 20)
    const height = line.size

    let x = line.x

    if (line.align === 'center') x -= width / 2
    if (line.align === 'right') x -= width

    return {
        x,
        y: line.y - height / 2,
        width,
        height
    }
}

function drawSelectedLine() {
    const line = getSelectedLine()

    if (!line) return

    const bounds = getLineBounds(line)

    gCtx.save()

    gCtx.strokeStyle = '#ffffff'
    gCtx.lineWidth = 2
    gCtx.setLineDash([5, 5])

    gCtx.strokeRect(
        bounds.x - 8,
        bounds.y - 8,
        bounds.width + 16,
        bounds.height + 16
    )

    gCtx.restore()
}

function getEvPos(ev) {
    const rect = gElCanvas.getBoundingClientRect()

    return {
        x: (ev.clientX - rect.left) * (gElCanvas.width / rect.width),
        y: (ev.clientY - rect.top) * (gElCanvas.height / rect.height)
    }
}

function getClickedLineIdx(pos) {
    const lines = getMeme().lines

    for (let i = lines.length - 1; i >= 0; i--) {
        const bounds = getLineBounds(lines[i])

        const isInside =
            pos.x >= bounds.x - 8 &&
            pos.x <= bounds.x + bounds.width + 8 &&
            pos.y >= bounds.y - 8 &&
            pos.y <= bounds.y + bounds.height + 8

        if (isInside) return i
    }

    return -1
}

function onDown(ev) {
    const pos = getEvPos(ev)
    const lineIdx = getClickedLineIdx(pos)

    if (lineIdx === -1) return

    setSelectedLine(lineIdx)

    gIsDragging = true
    gStartPos = pos

    gElCanvas.setPointerCapture(ev.pointerId)
    gElCanvas.style.cursor = 'grabbing'

    updateEditorControls()
    renderMeme()
}

function onMove(ev) {
    if (!gIsDragging) return

    const pos = getEvPos(ev)

    const dx = pos.x - gStartPos.x
    const dy = pos.y - gStartPos.y

    moveSelectedLine(dx, dy)

    gStartPos = pos

    renderMeme()
}

function onUp() {
    gIsDragging = false
    gElCanvas.style.cursor = 'grab'
}

function getMemeDataUrl() {
    const elCanvas = document.createElement('canvas')

    elCanvas.width = gElCanvas.width
    elCanvas.height = gElCanvas.height

    const ctx = elCanvas.getContext('2d')
    const meme = structuredClone(getMeme())
    const img = getImgById(meme.selectedImgId)
    const elImg = new Image()

    return new Promise((resolve, reject) => {
        elImg.onload = () => {
            try {
                ctx.drawImage(
                    elImg,
                    0,
                    0,
                    elCanvas.width,
                    elCanvas.height
                )

                meme.lines.forEach(line => drawText(line, ctx))

                resolve(elCanvas.toDataURL('image/jpeg', 1))
            } catch (err) {
                reject(err)
            }
        }

        elImg.onerror = () => reject(new Error('Image failed to load'))

        elImg.src = img.url
    })
}

async function onDownloadMeme(elLink, ev) {
    ev.preventDefault()

    try {
        const dataUrl = await getMemeDataUrl()
        const elDownload = document.createElement('a')

        elDownload.href = dataUrl
        elDownload.download = 'my-meme.jpg'
        elDownload.click()
    } catch (err) {
        console.log('download error:', err)
        alert('Could not download meme')
    }
}

async function onSaveMeme() {
    try {
        const dataUrl = await getMemeDataUrl()

        saveMeme(dataUrl)

        alert('Meme saved successfully!')
    } catch (err) {
        alert('Could not save meme')
        console.log('save error:', err)
    }
}

function getStickersPerPage() {
    return window.matchMedia('(max-width: 900px)').matches ? 4 : 3
}

function renderStickers() {
    const stickers = getStickers()
    const stickersPerPage = getStickersPerPage()
    const startIdx = gStickerPage * stickersPerPage

    const visibleStickers = stickers.slice(
        startIdx,
        startIdx + stickersPerPage
    )

    const strHTMLs = visibleStickers.map(sticker => `
        <button onclick="onAddSticker('${sticker}')">
            ${sticker}
        </button>
    `)

    document.querySelector('.stickers-container').innerHTML = `
        <button onclick="onChangeStickerPage(-1)" aria-label="Previous stickers">❮</button>
        ${strHTMLs.join('')}
        <button onclick="onChangeStickerPage(1)" aria-label="Next stickers">❯</button>
    `
}

function onChangeStickerPage(diff) {
    const pageCount = Math.ceil(
        getStickers().length / getStickersPerPage()
    )

    gStickerPage = (gStickerPage + diff + pageCount) % pageCount

    renderStickers()
}

function onAddSticker(sticker) {
    addSticker(sticker)
    updateEditorControls()
    renderMeme()
}

async function onShareMeme() {
    try {
        const dataUrl = await getMemeDataUrl()
        const res = await fetch(dataUrl)
        const blob = await res.blob()

        const file = new File(
            [blob],
            'my-meme.jpg',
            { type: 'image/jpeg' }
        )

        if (navigator.canShare && navigator.canShare({ files: [file] })) {
            await navigator.share({
                title: 'My Meme',
                files: [file]
            })
        } else {
            const elLink = document.createElement('a')

            elLink.href = dataUrl
            elLink.download = 'my-meme.jpg'
            elLink.click()

            alert('Sharing is unavailable. Your meme was downloaded instead.')
        }
    } catch (err) {
        if (err.name === 'AbortError') return

        console.log('share error:', err)
        alert('Could not share meme')
    }
}