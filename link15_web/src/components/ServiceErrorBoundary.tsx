import {Component} from 'react'
import type {ReactNode} from 'react'
export default class ServiceErrorBoundary extends Component<{children:ReactNode},{failed:boolean}>{
 state={failed:false}
 static getDerivedStateFromError(){return {failed:true}}
 render(){return this.state.failed?<main className="account-workspace" role="alert"><section className="account-panel"><h1>화면을 불러오지 못했습니다.</h1><p>저장하지 않은 내용이 있다면 복사한 후 새로고침해 주세요. 문제가 계속되면 운영자에게 문의해 주세요.</p><button className="account-primary" onClick={()=>window.location.reload()}>다시 불러오기</button><a href="mailto:jake337733@gmail.com" className="account-secondary">운영자 문의</a></section></main>:this.props.children}
}
