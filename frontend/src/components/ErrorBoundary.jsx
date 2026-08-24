import { Component } from "react";

class ErrorBoundary extends Component{
    constructor(props){
        super(props);
        this.state = {
            hasError: false,
            error: null,
        };
    }
    static getDerivedStateFromError(error){
        return{
            hasError: true,
            error: error,
        };
    }
    componentDidCatch(error, errorInfo){
        console.error("react error: ", error);
        console.error("react error info", errorInfo);
    }
    render(){
        if(this.state.hasError){
            return(
                <main>
                    <h1>something went wrong, randy</h1>
                    <p>
                        an unexpected error, wow.
                    </p>
                    <button type="button" onClick={()=>window.location.reload()}>
                        reload page
                    </button>
                </main>
            );
        }
        return this.props.children;
    }
}
export default ErrorBoundary;