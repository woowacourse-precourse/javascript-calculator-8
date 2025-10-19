class StringCalculator {
    add(string) {
        if (!string) {
            return 0;
        }

        const normalized = string.replace(/\\n/g, '\n'); 

        let delimiter = /[,:]/;     
        let numberString = normalized;  

        if (normalized.startsWith('//')) {
            const parts = normalized.split('\n');
            const controlLine = parts[0]; 
            numberString = parts[1];

            delimiter = controlLine.substring(2);
        }

        const numberAsString = numberString.split(delimiter);

        // 예외 처리
        for (const str of numberAsString) {

            if (str === '') {
                throw new Error("[ERROR] 구분자 사이에 값이 비어있습니다.");
            }

            const number = parseInt(str, 10);

            if (isNaN(number)) {
                throw new Error("[ERROR] 숫자가 아닌 값이 포함되어 있습니다.");
            }

            if (number < 0) {
                throw new Error("[ERROR] 음수는 입력할 수 없습니다.");
            }

        }

        const result = numberAsString.reduce((accumulator, currentString) => {
            const number = parseInt(currentString, 10);
            return accumulator + number;
        }, 0);
        
        
        return result;
    }
}

export default StringCalculator;