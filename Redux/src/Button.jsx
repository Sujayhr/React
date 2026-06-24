import { useDispatch } from 'react-redux'
import { addMoney, removeMoney } from './store'

export default function Button() {
  const dispatch = useDispatch();
  return (
    <div>
      <button onClick={() => dispatch(addMoney(2000))}>
        Add addMoney
      </button>
      <br></br>
      <button onClick={() => dispatch(removeMoney(2000))}>
        Remove removeMoney
      </button>
    </div>
  )
}