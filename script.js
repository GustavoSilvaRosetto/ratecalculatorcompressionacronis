function compressionAcronis(originalSize,originalCompacted) {

    const calculator = ( (originalSize - originalCompacted) / originalSize ) * 100;

    return calculator.toFixed(2) + '%';
    
}

const inputCompactedData = document.getElementById('compacted-data');

const inputCompactedWithoutData = document.getElementById('compacted-without-data');

const inputRunCompressionAcronis = document.getElementById('run-compression-acronis');

const clearResultsAcronis = document.getElementById('clear-results-acronis')

const resultp = document.getElementById('result-acronis')

inputRunCompressionAcronis.addEventListener('click', function() {

    const compacted = (inputCompactedData.value);
    const original = (inputCompactedWithoutData.value);

    if (compacted.length === 0 || original.length === 0) {

        resultp.innerText = 'Por favor insira dados'

    }

    else if (compacted.includes(',') || original.includes(',')) {

        resultp.innerText = 'Por favor insira números quebrados com ponto'

    } else if (isNaN(compacted) || isNaN(original)) {

        resultp.innerText = 'Por favor só insira números'

    } else {

        resultp.innerText = `Taxa de compactação foi de: ${compressionAcronis(original,compacted)}`

    }


} )

clearResultsAcronis.addEventListener('click', function() {

    resultp.innerText = ''

    inputCompactedData.innerText = ''

    inputCompactedWithoutData.innerText = ''
    
})
