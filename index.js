document.getElementById('color-picker').value = "#F55A5A";

document.addEventListener('click', function(e) {
    switch (e.target.id) {
        case "get-colors-btn":
            const hexValue = document.getElementById('color-picker').value;
            const modeValue = document.getElementById('color-selector').value;
            fetch(`https://www.thecolorapi.com/scheme?hex=${hexValue.slice(1)}&format=json&mode=${modeValue}`)
                .then(res => res.json())
                .then(colors => renderColors(colors))
            break;
        case "dark-mode-btn":
            document.body.classList.toggle('dark-back');
            document.querySelector('footer').classList.toggle('dark-back');
            document.getElementById('color-selector').classList.toggle('dark-select');
            document.getElementById('dark-mode-btn').classList.toggle('dark-btn');
            document.getElementById('get-colors-btn').classList.toggle('dark-btn');
            break;
        case "hex-text-1":
        case "hex-text-2":
        case "hex-text-3":
        case "hex-text-4":
        case "hex-text-5":
            copyHex(e.target.textContent)
            break;
    }
})

function renderColors(colorsJSON) {
    colorsJSON.colors.forEach(function(color, index) {
        document.querySelector(`.color-div-${index + 1}`)
            .style.backgroundColor = color.hex.value;
        (document.getElementById(`hex-text-${index + 1}`))
            .textContent = color.hex.value;
    })
}

function copyHex(hexValue) {
  const textarea = document.createElement("textarea")
  document.body.appendChild(textarea)
    
  textarea.value = hexValue
  textarea.select()
  document.execCommand("copy")
    
  textarea.remove()
  alert(hexValue + ' has been copied to clipboard!')
}