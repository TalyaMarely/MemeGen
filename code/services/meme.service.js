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