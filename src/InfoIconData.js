import LocationOnIcon from '@mui/icons-material/LocationOn';
import PublicIcon from '@mui/icons-material/Public';
import PhoneIcon from '@mui/icons-material/Phone';
import MailIcon from '@mui/icons-material/Mail';
import FaxIcon from '@mui/icons-material/Fax';
import Clear from '@mui/icons-material/Clear';
import { Avatar, ListItemAvatar, ListItemText, ListItem, List, Typography, Grid, Box } from '@mui/material';
import Button from '@mui/material/Button';
import {Storedirected, mapAction } from './redux/actions';
import { useSelector, useDispatch } from 'react-redux';
const InfoIconData = () => {
    var SiteData = useSelector(state => state.SiteData);
    const alternateRoute = SiteData.map_alternate_routes ? true : false;
    const optimizationpoints = SiteData.map_optimizewaypoints ? true : false;
    const avoidferries = SiteData.map_avoidferries ? true : false;
    const avoidhighways = SiteData.map_avoidhighways ? true : false;
    const avoidtools = SiteData.map_avoidtolls ? true : false;
    const popupLocation = useSelector(state => state.InfoBox);
    var dispatch = useDispatch();
    var center = useSelector(state => state.InfoBoxCenter);
    async function StoreDirection( data ) {
        var destination = data.metadata.latitude + ',' + data.metadata.longitude;
        // eslint-disable-next-line no-undef
        const directionsService = new google.maps.DirectionsService();
        const results = await directionsService.route({
            origin: center.lat + ',' + center.lng,
            destination: destination,
            // eslint-disable-next-line no-undef
            travelMode: google.maps.TravelMode.DRIVING,
            optimizeWaypoints: optimizationpoints,
            avoidFerries: avoidferries,
            avoidHighways: avoidhighways,
            avoidTolls: avoidtools,
            provideRouteAlternatives: alternateRoute,  
        });
        dispatch(mapAction(results));
        dispatch(Storedirected({ clicked: true, data: data }));
    }
    const closeInfoBox =  () => {
        for ( let element of document.getElementsByClassName('rslInfobox') ){
            element.style.display="none";
        }
    }
    if ( popupLocation.length === 0 ) {
        return;
    }
    return(
        <Box sx={{ flexGrow: 1 }}>
            <Grid container>
                <img className="map_location_thumbnail" src={(popupLocation.length !== 0) ? popupLocation.metadata.thumbnail : ''} alt="marker" />
                <span className="rslClosePopup" onClick={closeInfoBox} style={{cursor:'pointer'}}><Clear /></span>
                <Typography className="map_store_title" >{(popupLocation.length !== 0) ? popupLocation.title.rendered : ''}</Typography>
                    {<Typography className="map_popup_address">{(popupLocation.length !== 0) ? popupLocation.metadata.fulladdress : ''}</Typography>}
                    {('yes' == SiteData.enable_infobox_items) ? <List sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }} >
                        <ListItem className="map_popup_items">
                            <ListItemAvatar style={{minWidth:'30px'}}>
                                <Avatar sx={{ width: 24, height: 24 }}>
                                    <MailIcon sx={{ fontSize: 14 }} />
                                </Avatar>
                            </ListItemAvatar>
                            <ListItemText style={{fontSize:'8px'}} primary={<Typography>{(popupLocation.length !== 0) ? popupLocation.metadata.email : ''}</Typography>} />
                        </ListItem>
                        <ListItem>
                            <ListItemAvatar style={{minWidth:'30px'}}>
                                <Avatar sx={{ width: 24, height: 24 }}>
                                    <LocationOnIcon sx={{ fontSize: 14 }} />
                                </Avatar>
                            </ListItemAvatar>
                            <ListItemText primary={<Typography>{(popupLocation.length !== 0) ? popupLocation.metadata.email : ''}</Typography>} />
                        </ListItem>
                        <ListItem>
                            <ListItemAvatar style={{minWidth:'30px'}}>
                                <Avatar sx={{ width: 24, height: 24 }}>
                                    <FaxIcon sx={{ fontSize: 14 }} />
                                </Avatar>
                            </ListItemAvatar>
                            <ListItemText primary={<Typography>{(popupLocation.length !== 0) ? popupLocation.metadata.fax : ''}</Typography>} />
                        </ListItem>
                        <ListItem>
                            <ListItemAvatar style={{minWidth:'30px'}}>
                                <Avatar sx={{ width: 24, height: 24 }}>
                                    <PublicIcon sx={{ fontSize: 14 }} />
                                </Avatar>
                            </ListItemAvatar>
                            <ListItemText primary={<Typography>{(popupLocation.length !== 0) ? popupLocation.metadata.website : ''}</Typography>} />
                        </ListItem>
                        <ListItem>
                            <ListItemAvatar style={{minWidth:'30px'}}>
                                <Avatar sx={{ width: 24, height: 24 }}>
                                    <PhoneIcon sx={{ fontSize: 14 }} />
                                </Avatar>
                            </ListItemAvatar>
                            <ListItemText primary={<Typography>{(popupLocation.length !== 0) ? popupLocation.metadata.phone : ''}</Typography>} />
                        </ListItem>
                    </List> : ''}
                    <Box sx={{ flexGrow: 1 }}>
                        <Grid container>
                            <Grid item xs={6} md={6}>
                            <Button className="map_direction_btn" onClick={() => StoreDirection(popupLocation)}>{SiteData.label_direction_btn ? SiteData.label_direction_btn : 'Direction'}</Button>
                            </Grid>
                            <Grid item xs={6} md={6}>
                                {popupLocation.metadata.website ? <a className="css-1e6y48t-MuiButtonBase-root-MuiButton-root map_website_btn" href={popupLocation.metadata.website}>{SiteData.label_website ? SiteData.label_website : 'Website'}</a> : ''}
                            </Grid>
                        </Grid>
                    </Box>
            </Grid>
        </Box>
    )
}
export default InfoIconData;