exports.handler = function(context, event, callback) {
  const twiml = new Twilio.twiml.VoiceResponse();
  
  // Dial your Retell Agent number
  const dial = twiml.dial({ 
    callerId: '+17753169689'  // Your Twilio number
  });
  dial.number('+13074486464'); // Your Retell Agent number
  
  return callback(null, twiml);
};