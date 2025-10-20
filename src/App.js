import { MissionUtils } from "@woowacourse/mission-utils";

class App {
	async run() {
		// 입력
		const input = await  MissionUtils.Console.readLineAsync('덧셈할 문자열을 입력해 주세요.')
		if (!input) {
			throw new Error('[ERROR] 입력값이 존재하지 않아 에러가 발생했습니다. 시스템을 종료합니다.')
		}

		// 구분자 리스트
		const splitS = [',', ':']
		// 숫자 리스트
		let numbers = input
		// 커스텀 구분자가 있다면
		if (input.startsWith('//')) {
			const fIndex = input.indexOf('//')
			const sIndex = input.indexOf('\\n')
			// 커스텀 구분자를 구분자 리스트에 추가
			splitS.push(input.substring(2, sIndex))
			// \n 다음부터 숫자로 정의
			numbers = input.substring(sIndex + 2)
		}
		// 구분자 배열을 정규식으로 변환
		const regex = new RegExp(`[${splitS.join('')}]`, 'g')
		// 구분자로 숫자 분리
		const numList = numbers.split(regex)

		// 빈 문자열에 대한 처리

		const sum = numList.reduce((acc, cur) => {
			// 빈 문자열은 0으로 처리
			if (cur === '') return acc;
			const num = Number(cur);
			// 숫자가 아니거나 음수인 경우 에러 처리
			if (isNaN(num)) {
				throw new Error("[ERROR] 숫자가 아닌 값이 포함되어 있습니다.");
			}
			if (num < 0) {
				throw new Error("[ERROR] 음수는 입력할 수 없습니다.");
			}
			return acc + num
		}, 0)
		// 합계 출력
		MissionUtils.Console.print(`결과 : ${sum}`)

	}
}

export default App;
