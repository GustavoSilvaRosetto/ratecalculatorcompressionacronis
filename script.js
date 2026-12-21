function compressionAcronis(originalCompacted,originalSize) {

    const calculator = ( (originalSize - originalCompacted) / originalSize ) * 100;

    return calculator.toFixed(2) + '%';
    
}

const inputCompactedData = document.getElementById('compacted-data');

const inputCompactedWithoutData = document.getElementById('compacted-without-data');

const inputRunCompressionAcronis = document.getElementById('run-compression-acronis');

const clearResultsAcronis = document.getElementById('clear-results-acronis')

const resultp = document.createElement('p')

inputRunCompressionAcronis.addEventListener('click', function() {

    const compacted = (inputCompactedData.value);
    const original = (inputCompactedWithoutData.value);

    if (compacted.includes(',') || original.includes(',')) {

        resultp.innerText = 'Por favor insira números quebrados com ponto'
        document.body.append(resultp);

    } else if (isNaN(compacted) || isNaN(original)) {

        resultp.innerText = 'Por favor só insira números'
        document.body.append(resultp);

    } else {

        resultp.innerText = `Taxa de compactação foi de: ${compressionAcronis(compacted, original)}`
        document.body.append(resultp);

    }

} )

clearResultsAcronis.addEventListener('click', function(){

    resultp.remove();

})