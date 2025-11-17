import React from "react";
import { useRouter } from "next/router";

const NewPage = () => {
  const router = useRouter();

  const handleContinueClick = () => {
    router.push("/Homepageesta");
  };

  return (
    <div>
      <h1>Welcome to the New Page!</h1>
      <button onClick={handleContinueClick}>Continue</button>
    </div>
  );
};

export default NewPage;
