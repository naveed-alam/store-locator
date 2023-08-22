import { useSelector } from 'react-redux';
import { GAutoComplete, MapRadius, Categories, CountryStateCity } from './HeaderComponents';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
const Header = () => {
    var SiteData = useSelector(state => state.SiteData);
    var mdSize2 = 6;
    if ( SiteData.hidesetaddress || SiteData.hidecategories ) {
        mdSize2 = 12;
    }
    return (
    !SiteData.hideheader ?
        <Box sx={{ flexGrow: 1 }}>
            <Grid container className="rslStoresHeader">
                <Grid item xs={12} md={6}>
                    <GAutoComplete />
                </Grid>
                <Grid item xs={12} md={6}>
                    {!SiteData.hiderange ? <MapRadius /> : ''}
                </Grid>
                <Grid item xs={12} md={mdSize2}>
                    {!SiteData.hidecategories ? <Categories /> : ''}
                </Grid>
                <Grid item xs={12} md={mdSize2}>
                    {!SiteData.hidesetaddress ? <CountryStateCity /> : ''}
                </Grid>
            </Grid>
        </Box>
     : ''
    )
}
export default Header;