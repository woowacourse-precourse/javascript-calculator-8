import { MissionUtils } from "@woowacourse/mission-utils";

class App {
	async run() {
		// 입력
		const input = await  MissionUtils.Console.readLineAsync('덧셈할 문자열을 입력해 주세요.')
		if (!input) {
			throw new Error('[ERROR] 입력값이 존재하지 않아 에러가 발생했습니다. 시스템을 종료합니다.')
		}
	}
}

export default App;
