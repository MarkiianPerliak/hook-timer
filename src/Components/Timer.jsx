import React, { useState, useEffect, useRef} from "react";


// class Timer extends React.Component {
//   constructor(props) {
//     super(props);

//     this.state = {
//       seconds: props.initialValue || 0,
//       isRunning: true,
//     };

//     this.intervalId = null;
//   }

//   componentDidMount() {
//     this.startTimer();
//   }

//   componentWillUnmount() {
//     this.clearTimer();
//   }

//   componentDidUpdate(prevProps, prevState) {
//     if (prevState.isRunning !== this.state.isRunning) {
//       if (this.state.isRunning) {
//         this.startTimer();
//       } else {
//         this.clearTimer();
//       }
//     }
//   }

//   startTimer = () => {
//     if (this.intervalId) return;

//     this.intervalId = setInterval(() => {
//       this.setState((prev) => ({
//         seconds: prev.seconds + 1,
//       }));
//     }, 1000);
//   };

//   clearTimer = () => {
//     clearInterval(this.intervalId);
//     this.intervalId = null;
//   };

//   toggleTimer = () => {
//     this.setState((prev) => ({
//       isRunning: !prev.isRunning,
//     }));
//   };

//   render() {
//     const { seconds, isRunning } = this.state;

//     return (
//       <div>
//         <h2>{seconds}</h2>
//         <button onClick={this.toggleTimer}>
//           {isRunning ? "Pause" : "Resume"}
//         </button>
//       </div>
//     );
//   }
// }

// export default Timer;


export function Timer({startSeconds = 0}) {
    const [seconds, setSeconds] = useState(startSeconds);
    const [isRunning, setIsRunning] = useState(true);
    const intervalRef = useRef(null);
    

    useEffect(() => {
        // тіло useeffect = методу життєвого циклу такого як вілмаунт
        if (!isRunning) {
            clearInterval(intervalRef.current)
            intervalRef.current = null;
            return
        }
        intervalRef.current = setInterval(() => {
        setSeconds((prev) => (
            prev + 1
        ));
        console.log(intervalRef)
     }, 1000);

     // ретурн це анмаунт. 

     return () => {clearInterval(intervalRef.current); intervalRef.current = null;}
     

     // квадратні дужки якщо вони пусті вони відпрацють при запуску сторінки
     //  один раз а якщо вони не пусті воно буде працювати як підписка в соц мережах
    }, [isRunning])

    const toggleTimer = () => {
        setIsRunning((prev) => (
            !prev
        ));
    }
    return (
              <div>
        <p>{seconds}</p>
        <button onClick={toggleTimer}>
          {isRunning ? "Pause" : "Resume"}
        </button>
      </div>
    )
}