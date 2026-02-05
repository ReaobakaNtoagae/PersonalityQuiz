import React from "react";

export default function Question({ question, options, onAnswer }) {
    return (
        <div className="question-container">
            <h2 className="question-text">{question}</h2>
            <div className="options-container">
                {options.map(function (option, index) {
                    return (
                        <button
                            key={index}
                            className="option-button"
                            onClick={function () {
                                onAnswer(option.text);
                            }}
                        >
                            {option.text}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}