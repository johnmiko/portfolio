import React from 'react';
import { Box, Button, Stack, Typography } from '@mui/material';
import AndroidIcon from '@mui/icons-material/Android';
import { testerSignUpUrl, type AndroidApp } from '../data/android';

/** Download the Android app, or sign up to test it on Google Play. */
const AndroidSection: React.FC<{ name: string; app: AndroidApp }> = ({ name, app }) => (
  <Box component="section" sx={{ mt: 4 }}>
    <Typography variant="h5" component="h2" sx={{ fontWeight: 700, mb: 1 }}>Get it on Android</Typography>
    <Typography sx={{ mb: 1.5 }}>
      Download the app, then open the file on your phone. Android will ask you to allow installs from your browser the first time.
    </Typography>
    <Typography sx={{ mb: 2 }}>
      You can also help get {name} onto Google Play, which needs at least 12 testers who stay signed up for 14 days. {app.playTestUrl
        ? 'Join with the Google account you use on your phone.'
        : 'Send the Google account email you use on your phone, and you’ll get an invite when testing opens.'}
    </Typography>
    <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
      <Button variant="contained" href={app.apkUrl} startIcon={<AndroidIcon />}>Download for Android</Button>
      <Button variant="outlined" href={testerSignUpUrl(name, app)}>Become a Google Play tester</Button>
    </Stack>
  </Box>
);

export default AndroidSection;
