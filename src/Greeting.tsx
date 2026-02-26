import React from "react";

type GreetingProps = {
  name: string;
};

const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return (
    <h1 className="text-2xl font-bold text-gray-800">
      Bonjour, <span className="text-indigo-600">{name}</span> ! Bienvenue dans votre projet TypeScript avec React. 
    </h1>
  );
};

export default Greeting;