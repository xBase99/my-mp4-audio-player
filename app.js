document.getElementById('mp4-input').addEventListener('change', function(event) {
    const file = event.target.files[0];
    
    if (file) {
        // 1. 파일 이름 UI 업데이트
        document.getElementById('file-name').textContent = file.name;
        document.getElementById('play-status').textContent = '재생 준비 완료 (오디오 스트림 추출)';

        // 2. 파일을 가리키는 로컬 Blob URL 생성
        const fileURL = URL.createObjectURL(file);
        
        const audioPlayer = document.getElementById('audio-player');
        
        // 3. 오디오 플레이어의 소스로 MP4 지정 (비디오는 브라우저가 자동 제외)
        audioPlayer.src = fileURL;
        
        // 4. 즉시 재생
        audioPlayer.play().then(() => {
            document.getElementById('play-status').textContent = '오디오 재생 중...';
        }).catch(error => {
            console.error("재생 실패:", error);
            document.getElementById('play-status').textContent = '재생에 실패했습니다. (코덱 확인 필요)';
        });

        // 5. 메모리 누수 방지를 위한 파일 해제 이벤트 바인딩
        audioPlayer.onended = function() {
            document.getElementById('play-status').textContent = '재생 완료';
            URL.revokeObjectURL(fileURL);
        };
    }
});