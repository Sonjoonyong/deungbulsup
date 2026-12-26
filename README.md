# 등불숲

친구와 직업을 나눠 함께 숲 깊은 곳까지 들어가는 2D 협동 로그라이크입니다. (1~6명)

- 홈페이지: https://deungbulsup.pages.dev/
- 바로 하기: https://deungbulsup.pages.dev/play/
- 이주의 랭킹: https://deungbulsup.pages.dev/rank/
- 게임 안내: https://deungbulsup.pages.dev/guide/

친구와 할 때는 '방 만들기'를 누르고 방 코드나 초대 링크를 보내면 됩니다. 예전에 받은 초대 링크와 저장 링크도 그대로 열립니다.

플레이어끼리 직접 연결합니다(PeerJS). 직접 연결이 막힌 환경에서는 공용 MQTT 시험 서버로 돌아가며, 이때 내용은 방 코드로 암호화합니다. 진행 기록은 브라우저에 저장되고, 오늘의 숲은 시간 확인을 위해 이름 없이 판의 진행만 순위 서버로 보내고, 끝난 뒤 올리기를 누른 사람의 이름과 직업만 공개합니다.

## 이 저장소에 대해

이 저장소는 자동으로 만든 배포 파일만 담습니다. 파일을 여기서 직접 고치지 마세요. 다음 배포 때 모두 새로 덮어씁니다. 게임과 홈페이지의 개발은 다른 곳에서 합니다. 사람이든 AI든 여기서는 읽기만 해 주세요.

오류 신고는 [Issues](https://github.com/Sonjoonyong/deungbulsup/issues)에 남겨 주세요.
