import { useEffect } from 'react';
import axios from "axios";
import { locationsAction } from './redux/actions';
import { useDispatch, useSelector } from 'react-redux';
const baseUrl = `https://react-store-locator.wpmajesty.com/wp-json/wp/v2`;
const StoreLocations = () => {
    var SiteData = useSelector(state => state.SiteData);
    const countStores = SiteData.countStores;
    const hidepagination = SiteData.hidepagination;
    const noOfStores = SiteData.storesperload ? parseInt(SiteData.storesperload) : 20;
    var dispatch = useDispatch();
    var pagination = parseInt(useSelector(state => state.paginationOffset));
    var selectedCatId = useSelector(state => state.CategoryChoosed);
    pagination = pagination - 1;
    pagination = (pagination < 0 ) ? 0 : pagination;
    pagination = pagination * noOfStores;
    var url = ''
    if ( selectedCatId ) {
        if ( !hidepagination ) {
            url = `${baseUrl}/react-store-locator?rsl_categories=${selectedCatId}&per_page=${noOfStores}&offset=${pagination}`;
        } else {
            url = `${baseUrl}/react-store-locator?rsl_categories=${selectedCatId}&per_page=${countStores}`;
        }
    } else {
        if ( !hidepagination ) {
            url = `${baseUrl}/react-store-locator?per_page=${noOfStores}&offset=${pagination}`;
        } else {
            url = `${baseUrl}/react-store-locator?per_page=${countStores}`;
        }
    }
    useEffect(() => {
        axios.get(url)
        .then(resp => {
            if ( resp.status === 200 ) {
                for (var key in resp.headers) {
                    if (resp.headers.hasOwnProperty(key)) {
                        if ( 'x-wp-total' === key ) {
                            var allRecords = resp.headers[key];
                        }
                        if ( 'x-wp-totalpages' === key ) {
                            var totalPages = resp.headers[key];
                        }
                    }
                }
                dispatch(locationsAction({data:resp.data, allRecords: allRecords, totalPages:totalPages}));
            }
        }).catch( ( error ) => {
        } )
    }, [url])
}
export default StoreLocations;