/**
 * Generates a Twilio Access Token for the Voice SDK
 */
exports.handler = function(context, event, callback) {
  // Make sure you have these values set in your.env file
  const ACCOUNT_SID = context.ACCOUNT_SID;
  const API_KEY = context.TWILIO_API_KEY;
  const API_SECRET = context.TWILIO_API_SECRET;
  const TWIML_APP_SID = context.TWIML_APP_SID;

  // This can be any unique name for the browser client
  const identity = 'browser_client';

  const AccessToken = Twilio.jwt.AccessToken;
  const VoiceGrant = AccessToken.VoiceGrant;

  const voiceGrant = new VoiceGrant({
    outgoingApplicationSid: TWIML_APP_SID,
    incomingAllow: false, // Set to true if you want to receive incoming calls
  });

  const accessToken = new AccessToken(
    ACCOUNT_SID,
    API_KEY,
    API_SECRET,
    { identity: identity }
  );

  accessToken.addGrant(voiceGrant);

  // Create a response object to handle CORS
  const response = new Twilio.Response();

  // Set the CORS headers to allow requests from any origin
  response.appendHeader('Access-Control-Allow-Origin', '*');
  response.appendHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  response.appendHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Set the response body to the JSON token
  response.setBody({
    token: accessToken.toJwt(),
  });

  response.appendHeader('Content-Type', 'application/json');

  callback(null, response);
};