# 등불숲

친구와 직업을 나눠 함께 숲 깊은 곳까지 들어가는 2D 협동 로그라이크입니다. (1~6명)

- 홈페이지: https://sonjoonyong.github.io/deungbulsup/
- 바로 하기: https://sonjoonyong.github.io/deungbulsup/play/
- 이주의 랭킹: https://sonjoonyong.github.io/deungbulsup/rank/
- 게임 안내: https://sonjoonyong.github.io/deungbulsup/guide/

친구와 할 때는 '방 만들기'를 누르고 방 코드나 초대 링크를 보내면 됩니다. 예전에 받은 초대 링크와 저장 링크도 그대로 열립니다.

플레이어끼리 직접 연결합니다(PeerJS). 직접 연결이 막힌 환경에서는 공용 MQTT 시험 서버로 돌아가며, 이때 내용은 방 코드로 암호화합니다. 진행 기록은 브라우저에 저장되고, 랭킹 공개에 동의한 오늘의 숲 기록만 순위 서버로 보냅니다.

이 저장소는 배포 파일만 담습니다. 오류 신고는 [Issues](https://github.com/Sonjoonyong/deungbulsup/issues)에 남겨 주세요.
