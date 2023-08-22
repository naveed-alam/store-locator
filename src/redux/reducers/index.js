import {combineReducers} from 'redux';
import { paginationOffset, Storeclicked, MapCenterPoint, InfoBoxCenter,
     StoreLocations, CategoryChoosed, InfoBox, MapZoomValue, MadRadius, MapDirectionData, SiteData, MapCurrentLocation } from './AllReducers';
var reducers = combineReducers({
    paginationOffset : paginationOffset,
    Storeclicked : Storeclicked,
    MapCenterPoint: MapCenterPoint,
    StoreLocations: StoreLocations,
    CategoryChoosed: CategoryChoosed,
    MapDirectionData: MapDirectionData,
    SiteData: SiteData,
    InfoBox: InfoBox,
    MapZoomValue: MapZoomValue,
    InfoBoxCenter: InfoBoxCenter,
    MadRadius: MadRadius,
    MapCurrentLocation:MapCurrentLocation
});
export default reducers;