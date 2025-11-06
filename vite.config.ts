import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages 배포를 위한 설정
// 저장소 이름을 여기에 입력하세요 (예: '/multiplication-rain-game/')
export default defineConfig({
  plugins: [react()],
  base: './', // 상대 경로 사용 (어디서든 작동)
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  }
})

