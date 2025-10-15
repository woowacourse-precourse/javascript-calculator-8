import { Console } from '@woowacourse/mission-utils';

class App {
	async run() {
		try {
			const defaultDelimiters = [',', ':'];

			const input = await Console.readLineAsync(
				'덧셈할 문자열을 입력해 주세요.\n'
			);

			if (input === '') {
				Console.print('결과 : 0');
				return;
			}

			let allDelimiters;
			let numbersPart;

			// 커스텀 구분자 유무에 따른 파싱
			if (input.startsWith('//')) {
				const parts = input.split('\\n'); // 입력 문자열 안에 \n 문자 처리
				if (parts.length !== 2) {
					throw new Error('[ERROR] 잘못된 커스텀 구분자 형식입니다.');
				}
				const delimiterToken = parts[0].substring(2);
				if (!delimiterToken) {
					throw new Error('[ERROR] 커스텀 구분자가 비어있습니다.');
				}
				numbersPart = parts[1];
				allDelimiters = [...defaultDelimiters, delimiterToken];
			} else {
				numbersPart = input;
				allDelimiters = defaultDelimiters;
			}

			// 정규식 특수문자 escape 처리
			const escapedDelimiters = allDelimiters.map((d) =>
				d.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
			);
			const delimiterRegex = new RegExp(escapedDelimiters.join('|'));

			// 숫자 배열 파싱
			const numbers = numbersPart.split(delimiterRegex).map((n) => {
				const num = Number(n);
				if (isNaN(num)) {
					throw new Error(`[ERROR] 숫자가 아닌 값이 포함되어 있습니다: "${n}"`);
				}
				if (num < 0) {
					throw new Error(`[ERROR] 음수는 허용되지 않습니다: ${num}`);
				}
				return num;
			});

			// 계산
			const total = numbers.reduce((acc, curr) => acc + curr, 0);
			Console.print(`결과 : ${total}`);
		} catch (err) {
			throw err;
		}
	}
}

export default App;
