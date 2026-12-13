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
    resetMeme(imgId)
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

let gShowAllKeywords = false

function onSearch(value) {
    setFilterBy(value)
    renderGallery()
}

function renderKeywords() {
    const keywords = getKeywordSearchCountMap()
    const entries = Object.entries(keywords)

    const visibleKeywords = gShowAllKeywords
        ? entries
        : entries.slice(0, 5)

    const strHTMLs = visibleKeywords.map(([keyword, count]) => `
        <button class="keyword-btn"
                style="font-size: ${Math.min(0.8 + count / 20, 2.5)}rem"
                onclick="onKeywordClick('${keyword}')">
            ${keyword}
        </button>
    `)

    strHTMLs.push(`
        <button class="more-btn" onclick="onToggleKeywords()">
            ${gShowAllKeywords ? 'less...' : 'more...'}
        </button>
    `)

    document.querySelector('.keywords-container').innerHTML =
        strHTMLs.join('')
}

function onKeywordClick(keyword) {
    increaseKeywordCount(keyword)

    document.querySelector('.gallery-filter input').value = keyword

    onSearch(keyword)
    renderKeywords()
}

function onToggleKeywords() {
    gShowAllKeywords = !gShowAllKeywords
    renderKeywords()
}

function renderSearchOptions() {
    const keywords = getKeywords()

    document.querySelector('#search-keywords').innerHTML =
        keywords.map(keyword => `
            <option value="${keyword}"></option>
        `).join('')
}

function onRandomMeme() {
    createRandomMeme()
    onShowEditor()
    renderMeme()
}