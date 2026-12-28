"use client";

import React from "react";
import Main, { StatisticsProps } from "@/app/[locale]/statistics/main";

const Client: React.FC<StatisticsProps> = (props) => <Main {...props} />;

export default Client;
