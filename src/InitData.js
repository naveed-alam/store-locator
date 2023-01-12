import {  useEffect } from 'react'
import { useDispatch } from 'react-redux'
import axios from "axios"
import { SiteDataAction } from './actions'
const InitData = () => {
    var dispatch = useDispatch()
    const url = `https://react-store-locator.wpmajesty.com/wp-json/map-stores/map-settings`
    useEffect(() => {
        axios.get(url)
        .then(resp => {
            if ( resp.status === 200 ) {
                dispatch(SiteDataAction(resp.data))
            }
        }).catch( ( error ) => {} );
    }, [url]);

}
export default InitData;