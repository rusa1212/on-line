function LoadingState({ message = '불러오는 중...' }) {
  return <div className="loading-state" role="status">{message}</div>
}

export default LoadingState
