import React, { useState } from 'react'

export default function Textform(props) {

    const handleUpClick = () => {
        let newText = text.toUpperCase();
        setText(newText);
        props.showAlert("Coverted to UpperCase!", "success")
    }

    const handleLowClick = () => {
        let newText = text.toLowerCase();
        setText(newText);
        props.showAlert("Coverted to LowerCase!", "success")
    }

    const handleClear = () => {
        //Text Cleared
        let newText = ""
        setText(newText);
        props.showAlert("Text Cleared!", "success")
    }

    const speak = () => {
        // reads the text
        let msg = new SpeechSynthesisUtterance();
        msg.text = text;
        window.speechSynthesis.speak(msg);
      }

    const handleCopy = () => {
        //Copy the text
        var copyText = document.getElementById("myBox");
        copyText.select();
        copyText.setSelectionRange(0, 99999); 
        navigator.clipboard.writeText(copyText.value);
        document.getSelection().removeAllRanges();
        props.showAlert("Text Copied to Clipboard!", "success")
      }

    const handleExtraSpaces = () => {
        //Remove extra spaces from the text
        let newText = text.split(/[ ]+/)
        setText(newText.join(" "));
        props.showAlert("Extra Spaces Removed!", "success")
    }

    const handleOnChange = (event) => {
        // console.log("Handle On Change");
        setText(event.target.value)
    }


    // Declare a new state variable, which we'll call "text"
    const [text, setText] = useState(''); //Default value of text varibale is " "; blank string/value

    //text = "new Text"; //Wrong way to change the state
    //setText("Enter the text here"); //Correct way to change the state

    return (
        <>
            <div className="container" style={{color: props.mode === 'dark'? 'white':'black', color: props.mode === 'dark'? 'white':'black'}}>
                <h1 className="mb-4">{props.heading}</h1>
                <div className="mb-3">
                    <label for="myBox" class="form-label"></label>
                    <textarea className="form-control" value={text} style={{backgroundColor: props.mode === 'dark'? '#13466e':'white', color: props.mode === 'dark'? 'white':'black'}} onChange={handleOnChange} id="myBox" rows="8"></textarea>

                </div>
                <button disabled={text.length === 0} className="btn btn-primary mx-2 my-2" onClick={handleUpClick}>Convert to UpperCase</button>
                <button disabled={text.length === 0} className="btn btn-primary mx-2 my-2" onClick={handleLowClick}>Convert to LowerCase</button>
                <button disabled={text.length === 0} className="btn btn-primary mx-2 my-2" onClick={handleClear}>Clear Text</button>
                <button disabled={text.length === 0} type="submit" onClick={speak} className="btn btn-warning mx-2 my-2">Speak</button>
                <button disabled={text.length === 0} className="btn btn-primary mx-2 my-2" onClick={handleCopy}>Copy Text</button>
                <button disabled={text.length === 0} className="btn btn-primary mx-2 my-2" onClick={handleExtraSpaces}>Remove Extra Spaces</button>
            </div>

            <div className="container my-4" style={{color: props.mode === 'dark'? 'white':'black'}}>
                <h2>Your Text Summary</h2>
                <p><b>{text.split(/\s+/).filter((element) => {return element.length!==0}).length} words, {text.length} characters</b></p>
                <p><b>{0.008 * text.split(/\s+/).filter((element) => {return element.length!==0}).length} Minutes taken to read</b></p>

                <h3>Preview</h3>
                <p>{text.length>0? text: "Nothing to privew!"}</p>

            </div>
        </>
    )
}
