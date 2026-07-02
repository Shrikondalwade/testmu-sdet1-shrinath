const winston = require("winston");
const fs = require("fs-extra");
const path = require("path");

const logFolder = path.join(process.cwd(), "reports", "logs");

fs.ensureDirSync(logFolder);

const logger = winston.createLogger({

    level: "info",

    format: winston.format.combine(

        winston.format.timestamp({

            format: "YYYY-MM-DD HH:mm:ss"

        }),

        winston.format.printf(({ timestamp, level, message }) => {

            return `[${timestamp}] ${level.toUpperCase()} : ${message}`;

        })

    ),

    transports: [

        new winston.transports.Console(),

        new winston.transports.File({

            filename: path.join(logFolder, "automation.log")

        })

    ]

});

module.exports = logger;