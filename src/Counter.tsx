import React, { Component } from "react";

// 1. Interface pour les props (vide ici car on ne reçoit rien)
interface CounterProps {}

// 2.Interface pour le state
// On précise que "count" doit être un nombre
interface CounterState {
  count: number;
}

// 3. On type le composant avec <Props, State>
class Counter extends Component<CounterProps, CounterState> {

  // 4. Initialisation du state avec typage
  state: CounterState = {
    count: 0
  };

  // 5. Méthode pour incrémenter
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  // 6. Méthode pour décrémenter
  decrement = (): void => {
    this.setState({ count: this.state.count - 1 });
  };

  // 7.Méthode pour réinitialiser
  reset = (): void => {
    this.setState({ count: 0 });
  };

  render() {
    return (
      <div className="space-y-4">

        {/* Affichage du compteur */}
        <p className="text-lg font-semibold text-gray-700">
          Nombre : {this.state.count}
        </p>

        {/* Boutons */}
        <div className="flex justify-center gap-3">

          <button
            onClick={this.decrement}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition duration-300"
          >
            -
          </button>

          <button
            onClick={this.increment}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition duration-300"
          >
            +
          </button>

          <button
            onClick={this.reset}
            className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition duration-300"
          >
            Reset
          </button>

        </div>
      </div>
    );
  }
}

export default Counter;