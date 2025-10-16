class StringCalculator {
    add(string) {
        if (!string) {
            return 0;
        }

        const normalized = string.replace(/\\n/g, '\n'); 

        let delimiter = /[,;]/; 
        let numberString = normalized;  

        if (normalized.startsWith('//')) {
            const parts = normalized.split('\n');
            const controlLine = parts[0]; 
            numberString = parts[1];

            delimiter = controlLine.substring(2);
        }

        const numberAsString = numberString.split(delimiter);

        const result = numberAsString.reduce((accumulator, currentString) => {
            const number = parseInt(currentString, 10);
            return accumulator + number;
        }, 0);
        
        
        return result;
    }
}

export default StringCalculator;