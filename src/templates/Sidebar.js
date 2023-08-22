import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { StoreSlider, TimingAccordion, StoreMisc, RoutesList } from "./SidebarComponents";
import { Rating, List, ListItem, ListItemText, ListItemAvatar, Typography, Button, Pagination, Grid, Box } from "@mui/material/";
import { Storedirected, googlemapcenteraction, InfoBoxAction, MapZoomAction, paginationAction, InfoBoxCenterAction, currentLocationAction } from "../redux/actions";
import * as geolib from "geolib";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
const Sidebar = () => {
    const [expanded, setExpanded] = useState(false);
    const handleChange = (panel) => ( isExpanded ) => {
        setExpanded(isExpanded ? panel : false);
    };
    var coorinatesData = useSelector(state => state.MapCenterPoint);
    var MapCurrentLocation = useSelector(state => state.MapCurrentLocation);

    var center = coorinatesData.coordinates;
    var SiteData = useSelector(state => state.SiteData);
    var dispatch = useDispatch();
    const radius = useSelector(state => state.MadRadius);
    function backtostores() {
        dispatch(Storedirected(false))
    }
    const openInfoBox = ( data ) => {
        for ( let element of document.getElementsByClassName('rslInfobox') ) {
            element.style.display="none";
        }
        dispatch(googlemapcenteraction( { init: false, coordinates: { lat: parseFloat(data.metadata.latitude), lng: parseFloat(data.metadata.longitude) } } ));
        dispatch(MapZoomAction(20));
        dispatch(InfoBoxAction(data));
        var id = `infobox_${data.id}`;
        setTimeout(function() {
            if ( null !== document.getElementById(id) ) {
                document.getElementById(id).style.display = "block";
            }
        }, 1000);
        window.scrollTo({ top: 0, behavior: "smooth"});
    }
    var dlatitude = SiteData.dlatitude ? parseFloat(SiteData.dlatitude) : 48.8584;
    var dlongitude = SiteData.dlongitude ? parseFloat(SiteData.dlongitude) : 2.2945;
    var hidepagination = SiteData.hidepagination;
    var paginationinc = parseInt(useSelector(state => state.paginationOffset));
    if ( 0 === center.lng ) {
        center = {lat:dlatitude, lng: dlongitude};
    }
    const LocationsData = useSelector(state => state.StoreLocations);
    const Locations = LocationsData.data;
    var Storeclicked = useSelector(state => state.Storeclicked);
    if (Storeclicked.clicked) {
        const singleStoreClass = ('bottom-grid' === SiteData.sidebarposition) ? 'rslSingleStore' : '';
        return(
            <List className={singleStoreClass} sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
                <ArrowBackIcon className="rsl_backtostores" onClick={() => backtostores()} />
                {(!SiteData.hidegallery) ? <StoreSlider /> : ''}
                {(!SiteData.hidetiming) ? <TimingAccordion /> : ''}
                <StoreMisc />
                {(!SiteData.hidesteps) ? <RoutesList /> : ''}
            </List>
        )
    } else if (undefined !== Locations ) {
        var isyes = false;
        var latitude = 0;
        var longitude = 0;
        var storeCounter = 0;
        var thumbnail = false;
        const accordionClass = ('bottom-grid' === SiteData.sidebarposition) ? 'rslGridStore rslStoresAccordion' : 'rslStoresAccordion';
        const totalStoresLabel = SiteData.totalStoresLabel ? SiteData.totalStoresLabel : 'Total Stores';
        if ( SiteData.enableAccordion ) {
        return (<div className={accordionClass}>
            {Locations.map((location, index) => {
                longitude = parseFloat(location.metadata.longitude);
                latitude = parseFloat(location.metadata.latitude);
                isyes = geolib.isPointWithinRadius(
                    { latitude: latitude, longitude: longitude },
                    { latitude: center.lat, longitude: center.lng },//current
                    radius
                );
                if ( !isyes ) {
                    return '';
                }
                storeCounter++;
                thumbnail = location.metadata.thumbnail;
                var mdSize = 8;
                if ( !thumbnail ) {
                    mdSize = 12;
                }
                return (
                <div className="rslAllStoresAccordion" key={index}><Accordion expanded={expanded === `panel${storeCounter}`} onChange={handleChange(`panel${storeCounter}`)}>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1bh-content" id="panel1bh-header">
                        <Typography className="map_store_title">{location.title.rendered}</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Box sx={{ flexGrow: 1 }}>
                            <Grid container spacing={1}>
                                <Grid item xs={12} md={mdSize}>
                                    {!SiteData.hiderating ?
                                    <Rating name="half-rating" value={location.metadata.rating ? parseFloat(location.metadata.rating) : 0}
                                    size="small" readOnly precision={0.5} /> : ''}
                                    {!SiteData.hidesidebarphone ? <p className="rsl_store_phone">{location.metadata.phone}</p> : ''}
                                    {!SiteData.hidesidebaraddress ? <p>{location.metadata.fulladdress}</p> : ''}
                                    {!SiteData.hidesidebaremail ? <p className="rsl_store_email">{location.metadata.email}</p> : ''}
                                </Grid>
                                {(thumbnail && !SiteData.hidesidebarthumbnail) ? 
                                <Grid item xs={12} md={4}>
                                    <ListItemAvatar>
                                        <img alt="store" width="100" src={thumbnail} />
                                    </ListItemAvatar> 
                                </Grid> : ''}
                                <Grid item xs={12} md={12}>
                                    <span className="rslSidebarButtons">
                                        <Button clasName="sidebar_direction_button" onClick={ () => {openInfoBox(location)}}>{SiteData.label_direction_btn ? SiteData.label_direction_btn : 'Direction'}</Button>
                                        {location.metadata.website ? <a className="rslStoreWebsiteBtn" href={location.metadata.website}>{SiteData.label_website ? SiteData.label_website : 'Website'}</a> : ''}
                                    </span>
                                </Grid>
                            </Grid>
                        </Box>
                    </AccordionDetails>
                </Accordion></div>
                );
                })}
                {(!Storeclicked.clicked && !hidepagination) ? <Pagination count={ LocationsData.totalPages ? parseInt(LocationsData.totalPages) : 0 } hidePrevButton hideNextButton defaultPage={ 1 } variant="outlined" color="secondary" onClick={e => dispatch(paginationAction(e.target.textContent ? e.target.textContent : parseInt(paginationinc)))} /> : ''}
                {(Locations.length <= 0) ? <p>{SiteData.label_no_store ? SiteData.label_no_store : 'No store found'}</p> : ''}
          </div>
          );
        } else {
            async function currentLocation () {
                // const google = window.google;
                // const { Map } = await google.maps.importLibrary("maps");
                // var map = new Map(document.getElementById("rsl_googlemap"));
                if ( MapCurrentLocation.lat === 0 && MapCurrentLocation.lng === 0 ) {
                    const onSuccess = ( location ) => {
                        dispatch(currentLocationAction( { lat: location.coords.latitude, lng: location.coords.longitude } ));
                        dispatch(googlemapcenteraction( { coordinates: { lat: location.coords.latitude, lng: location.coords.longitude } } ));
                        // dispatch(InfoBoxCenterAction( { lat: location.coords.latitude, lng: location.coords.longitude } ));
                    };
                    const onError = ( error ) => {}
                    navigator.geolocation.getCurrentPosition(onSuccess, onError);
                } else {
                    dispatch(googlemapcenteraction( { coordinates: { lat: MapCurrentLocation.lat, lng: MapCurrentLocation.lng } } ));
                    // dispatch(InfoBoxCenterAction( { lat: MapCurrentLocation.lat, lng: MapCurrentLocation.lng } ));
                }
            }
        return (<><List sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
            <ListItem>
                <p>{`${totalStoresLabel} ${LocationsData.allRecords}`}</p>
                <Button className="show_current_location" onClick={currentLocation}>Show your location</Button>
            </ListItem>
            {Locations.map((location, index) => {
                longitude = parseFloat(location.metadata.longitude);
                latitude = parseFloat(location.metadata.latitude);
                isyes = geolib.isPointWithinRadius(
                    { latitude: latitude, longitude: longitude },
                    { latitude: center.lat, longitude: center.lng },//current
                    radius
                );
                if ( !isyes ) {
                    return;
                }
                // storeCounter++;
                return (
                    <ListItem key={index} alignItems="flex-start" xs="6">
                        <ListItemText className="map_store_title" primary={ location.title.rendered }
                            secondary={
                            <React.Fragment>
                                {!SiteData.hiderating ?
                                <Rating name="half-rating" value={location.metadata.rating ? parseFloat(location.metadata.rating) : 0}
                                size="small" readOnly precision={0.5} /> : ''}
                                {!SiteData.hidesidebarphone ? <span className="rsl_store_phone" style={{display:'block'}}>{location.metadata.phone}</span> : ''}
                                {!SiteData.hidesidebaraddress ? <span style={{display:'block'}}>{location.metadata.fulladdress}</span> : ''}
                                {!SiteData.hidesidebaremail ? <span className="rsl_store_email" style={{display:'block'}}>{location.metadata.email}</span> : ''}
                                    <Button className="sidebar_direction_button" onClick={ () => {openInfoBox(location)}}>{SiteData.label_direction_btn ? SiteData.label_direction_btn : 'Direction'}</Button>
                                    {location.metadata.website ? <a className="singleStoreWebsiteBtn css-1e6y48t-MuiButtonBase-root-MuiButton-root" href={location.metadata.website}>{SiteData.label_website ? SiteData.label_website : 'Website'}</a> : ''}
                            </React.Fragment>
                        } />
                        {(!SiteData.hidesidebarthumbnail && location.metadata.thumbnail) ? <ListItemAvatar>
                            <img className="rsl_store_image" alt="store" width="100" src={location.metadata.thumbnail} />
                        </ListItemAvatar> : ''}
                    </ListItem>
                );
            })}
            {(Locations.length <= 0) ? <p>{SiteData.label_no_store ? SiteData.label_no_store : 'No store found'}</p> : ''}
            </List>
            {(!Storeclicked.clicked && !hidepagination) ? <Pagination count={ LocationsData.totalPages ? parseInt(LocationsData.totalPages) : 0 } hidePrevButton hideNextButton defaultPage={ 1 } variant="outlined" color="secondary" onClick={e => dispatch(paginationAction(e.target.textContent ? e.target.textContent : parseInt(paginationinc)))} /> : ''}</>
            )}
        }
    }
export { Sidebar }