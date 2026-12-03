const cipherTable = document.querySelector('.letters-table');
let numberOfSvg = 0;

function createRect(background) {
    const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    rect.setAttribute('x', '0');
    rect.setAttribute('y', '0');
    rect.setAttribute('height', '32px');
    rect.setAttribute('width', '32px');
    rect.setAttribute('fill', background);
    return rect;
}
function createLetter(color, letter) {
    const letterText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    letterText.setAttribute('x', '16');
    letterText.setAttribute('y', '16');
    letterText.setAttribute('fill', color);
    letterText.setAttribute('alignment-baseline', 'middle');
    letterText.setAttribute('text-anchor', 'middle');
    letterText.textContent = letter;
    letterText.setAttribute('class', 'text');
    return letterText;
}
function createSVG(letter, color, background, container) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('id', ('svg' + numberOfSvg + ''));
    svg.setAttribute('width', '32px');
    svg.setAttribute('height', '32px');
    numberOfSvg++;

    const rect = createRect(background);
    svg.appendChild(rect);

    const letterText = createLetter(color, letter);
    svg.appendChild(letterText);

    container.appendChild(svg);
}
function drawCipherTable() {
    for (let row = 0; row <= 26; row++) {
        const rowLetters = document.createElement('div');
        rowLetters.setAttribute('class', 'row');

        for (let column = 0; column <= 26; column++) {
            if (row == 0 && column == 0) {
                createSVG(' ', '#50434f', '#b6a7b5', rowLetters);
            }
            else if (row == 0) {
                createSVG(String.fromCharCode(column + 65 - 1), '#50434f', '#b6a7b5', rowLetters);
            }
            else if (column == 0) {
                createSVG(String.fromCharCode(row + 65 - 1), '#50434f', '#b6a7b5', rowLetters);
            }
            else {
                createSVG(String.fromCharCode((column + row - 2) % 26 + 65), 'black', '#eed4ed', rowLetters);
            }
        }
        cipherTable.append(rowLetters);

    }
}
drawCipherTable();