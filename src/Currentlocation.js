import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { googlemapcenteraction, InfoBoxCenterAction, currentLocationAction } from "./redux/actions";
// import { ConstructionOutlined } from "@mui/icons-material";
const useGeoLocation = () => {
    var center = useSelector(state => state.MapCenterPoint);
    var MapCurrentLocation = useSelector(state => state.MapCurrentLocation);
    var dispatch = useDispatch();
    const [location, setLocation] = useState({
        loaded: false,
        coordinates: { lat: "", lng: "" },
    });
    const onSuccess = ( location ) => {
        // if ( !center.init ) {
        //     return;
        // }
        if ( MapCurrentLocation.lat === 0 || MapCurrentLocation.lng === 0 ) {
            dispatch(currentLocationAction({ lat: location.coords.latitude, lng: location.coords.longitude }));
        }
        setLocation( { loaded: true, coordinates: { lat: location.coords.latitude, lng: location.coords.longitude } } );
        dispatch(googlemapcenteraction( { init: false, coordinates: { lat: location.coords.latitude, lng: location.coords.longitude } } ));
        // dispatch(InfoBoxCenterAction( { lat: location.coords.latitude, lng: location.coords.longitude } ));
    };
    const onError = ( error ) => {
        if ( error.code === 1 ) {
            if ( document.getElementsByClassName('show_current_location').length > 0 ) {
                document.getElementsByClassName('show_current_location')[0].disabled = true;
                document.getElementsByClassName('show_current_location')[0].style.cursor = "no-drop";
            }
        }
        setLocation( { loaded: true, error: { code: error.code, message: error.message } }
    );
    }
    useEffect(() => {
        if (!("geolocation" in navigator)) {
            onError({ code: 0, message: "Geolocation not supported" });
        }
        if ( MapCurrentLocation.lat === 0 || MapCurrentLocation.lng === 0 ) {
            navigator.geolocation.getCurrentPosition(onSuccess, onError);
        }
    }, [location, center.init ]);
    return location;
};
export default useGeoLocation;