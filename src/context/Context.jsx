import { createContext, useState } from "react";
import runChat from "../config/gemini";
import { useEffect } from "react";
export const Context = createContext();

const ContextProvider = (props) => {
  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [previousPrompt, setPreviousPrompt] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");
  const [dark, setDark] = useState(false);
  const [typedText, setTypedText] = useState("");

  const toggleTheme = () => {
    setDark(!dark);
  };



  useEffect(() => {
    let index = 0;

    const interval = setInterval(() => {
      setTypedText(resultData.slice(0, index));

      index++;

      if (index > resultData.length) clearInterval(interval);
    }, 10);

    return () => clearInterval(interval);
  }, [resultData]);

  const onSent = async (prompt) => {
    const userPrompt = prompt || input;
    setResultData("");
    setLoading(true);
    setShowResult(true);
    setRecentPrompt(userPrompt);
    setPreviousPrompt((prev) => [...prev, userPrompt]);
    const response = await runChat(userPrompt);
    setResultData(response);
    setLoading(false);
    setInput("");
  };
  // onSent("What is react js");
  const contextValue = {
    previousPrompt,
    setPreviousPrompt,
    onSent,
    typedText,
    setRecentPrompt,
    recentPrompt,
    showResult,
    loading,
    resultData,
    input,
    setInput,
    dark,
    setDark,
    toggleTheme,
  };

  return (
    <Context.Provider value={contextValue}>{props.children}</Context.Provider>
  );
};

export default ContextProvider;
