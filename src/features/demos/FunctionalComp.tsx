import React from 'react';

// Higher-Order Component
const withLogger = (WrappedComponent: React.FC<IProps>) => {
  return (props: IProps) => {
    console.log('Props:', props);
    return <WrappedComponent {...props} />;
  };
};

interface IProps{
  name: string 
}
// Functional Component
const Greeting = ({ name }:IProps) => {
  return <h1>Hello, {name}!</h1>;
};

// Enhanced Component
const GreetingWithLogger = withLogger(Greeting);

const Person: React.FC = () => {
  return <GreetingWithLogger name="Alice" />;
};

export default Person;
