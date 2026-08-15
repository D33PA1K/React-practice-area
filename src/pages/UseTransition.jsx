import { useState, useTransition } from "react"

const UseTransition = () => {
  const deflist = [1, 2, 3, 4, 5]

  const [name, setname] = useState("")
  const [list, setlist] = useState(deflist)
  const [isPending, startTransition] = useTransition()
  const sizeoflist = 10000

  const handlchg = (e) => {
    const { value } = e.target
    setname(value)

    const data = []
    startTransition(() => {
      for (let i = 0; i < sizeoflist; i++) {
        data[i] = value
      }
      setlist(data)
    })
  }

  return (
    <>
      <input type="text" value={name} onChange={handlchg} />
      {isPending ? (
        <div>Loading........</div>
      ) : (
        list.map((item, index) => {
          return <div key={index}>List Item: {item}</div>
        })
      )}
    </>
  )
}
export default UseTransition