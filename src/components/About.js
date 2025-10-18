import React, { useState } from 'react'

export default function About(props) {

//     const [myStyle, setMyStyle] = useState(
    
//     {
//         backgroundColor: 'dark'?'rgb(36 74 104)':'white',
//         color: 'dark'? 'white':'#042743'
//     }
// )

let myStyle = {
    color: props.mode === 'dark'? 'white':'#042743',
    backgroundColor: props.mode === 'dark'?'rgb(36 74 104)':'white'
}

    return (
        <div className="container my-10" style={myStyle}>
            <h2>About Us</h2>
            <div className="accordion" id="accordionExample">
                <div className="accordion-item">
                    <h2 className="accordion-header">
                        <button className="accordion-button" style={myStyle} type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                        <strong>Analyze Your Text</strong> 
                        </button>
                    </h2>
                    <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                        <div className="accordion-body" style={myStyle}>
                        Introducing the Text Analyzer application, your ultimate companion for refining and enhancing your writing. This powerful tool is designed to provide comprehensive analysis and feedback on your text, ensuring clarity, coherence, and correctness. Whether you're drafting an essay, crafting a professional document, or simply honing your writing skills, the Text Analyzer offers detailed insights into grammar, style, readability, and more. With its intuitive interface and advanced algorithms, it makes the process of improving your writing effortless and efficient. Elevate your written communication to new heights with the Text Analyzer application.
                        </div>
                    </div>
                </div>
                <div className="accordion-item">
                    <h2 className="accordion-header">
                        <button className="accordion-button collapsed" style={myStyle} type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                            <strong>Free to use</strong> 
                        </button>
                    </h2>
                    <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                        <div className="accordion-body" style={myStyle}>
                        Discover the full potential of your written content with our Text Analyzer application, now completely free to use! Designed to provide in-depth analysis and actionable insights, our tool helps you improve readability, grammar, and overall quality. Whether you're a student, professional writer, or just someone looking to refine their text, our user-friendly interface and advanced features make it easy to elevate your writing. Take advantage of this no-cost offer and experience the benefits of top-tier text analysis without any financial commitment. Start enhancing your writing today!
                        </div>
                    </div>
                </div>
                <div className="accordion-item">
                    <h2 className="accordion-header">
                        <button className="accordion-button collapsed" style={myStyle} type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                            <strong>Browser Compatible</strong>
                        </button>
                    </h2>
                    <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                        <div className="accordion-body" style={myStyle}>
                        Experience the convenience of our Text Analyzer application, fully compatible with all major web browsers. Whether you prefer Chrome, Firefox, Safari, or Edge, our tool seamlessly integrates into your browser, providing instant access to powerful text analysis features. No need for downloads or installations—simply open your preferred browser and start refining your writing. With its cross-browser compatibility, the Text Analyzer ensures a smooth and consistent user experience, allowing you to enhance your text from any device, anywhere, anytime. Enjoy the flexibility and ease of use with our browser-friendly Text Analyzer application.
                        </div>
                    </div>
                </div>
            </div>
            {/* <button type="button" onClick={toggleStyle} className="btn btn-primary my-3">{btnText}</button> */}
        </div>
    )
}
