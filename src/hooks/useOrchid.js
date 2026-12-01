import { useEffect, useState } from "react"
import { getAll } from "../lib/apiOrchid";

 const useOrchid = () => {
    const [orchids, setOrchids] = useState([])
    useEffect(() => {
        const fetchOrchids = async () => {
            try {
                const res = await getAll()
                setOrchids(res.data)
            }
            catch (error) {
                console.log(error)
            }
        }
        fetchOrchids()
    }, [])
    return orchids
}

export default useOrchid