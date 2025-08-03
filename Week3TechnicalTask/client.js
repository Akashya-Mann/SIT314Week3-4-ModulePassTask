const mqtt = require('mqtt');
const client = mqtt.connect("mqtt://broker.hivemq.com:1883");

var topic = "/aka1";
var message = "the drone is reporting in SIR YES SIR";

client.on('connect', () => {
    console.log('mqtt connected');
    client.publish(topic, message);
    console.log('published to Topic: ' + topic + " with Message: " + message);
});
