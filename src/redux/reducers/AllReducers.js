export const MapCenterPoint = ( state, action ) => {
    if ( action.type === 'mapcenter' ) {
        return action.payload
    } else {
        if ( undefined === state ) {
            return { init: true, coordinates:{ lat: 48.8584, lng: 2.2945 } };
        } else {
            return state
        }
    }
}
export const MapCurrentLocation = ( state, action ) => {
    if ( action.type === 'currentlocation' ) {
        return action.payload
    } else {
        if ( undefined === state ) {
            return { lat: 0, lng: 0 };
        } else {
            return state
        }
    }
}
export const InfoBoxCenter = (  state, action  ) => {
    if ( action.type === 'infoboxcenter' ) {
        return action.payload
    } else {
        if ( undefined === state ) {
            return { lat: 48.8584, lng: 2.2945 };
        } else {
            return state
        }
    }
}
export const CategoryChoosed = (  state = false, action  ) => {
    if ( action.type === 'categorychoosed' ) {
        return action.payload
    } else {
        return state
    }
}
export const MapDirectionData = (  state = [], action  ) => {
    if ( action.type === 'mapdata' ) {
        return action.payload
    } else {
        return state
    }
}
export const InfoBox = (  state = [], action  ) => {
    if ( action.type === 'infobox' ) {
        return action.payload
    } else {
        return state
    }
}
export const MapZoomValue = (  state = 10, action  ) => {
    if ( action.type === 'mapzoom' ) {
        return action.payload
    } else {
        return state
    }
}
export const MadRadius = (  state = 7000000, action  ) => {
    if ( action.type === 'mapradius' ) {
        return action.payload
    } else {
        return state
    }
}
export const paginationOffset = ( state = 0, action ) => {
    if ( action.type === 'pagination' ) {
        return action.payload;
    } else {
        return state;
    }
}
export const SiteData = ( state = [], action ) => {
    if ( action.type === 'sitedata' ) {
        return action.payload
    } else {
        return state
    }
}
export const Storeclicked = ( state = false, action ) => {
    if ( action.type === 'storedirected' ) {
        return action.payload;
    } else {
        return false;
    }
}
export const StoreLocations = ( state = [], action ) => {
    if ( action.type === 'locations' ) {
        return action.payload
    } else {
        return state
    }
}