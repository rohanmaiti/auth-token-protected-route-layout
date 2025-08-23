/**
 * 
 * 1. have to send with { withCredentials: true  } in every request so that cookies's token goes with every request 
 *    and have to configure cors({ origin }) and have to set the httpOnly: true, secure: flase for dev mode so that token 
 *    reach to the BE successfully 
 * 2. in reduc-toolkit : (_,  {rejectWithValue} )  --> _ if no data to be send in request and 'rejecteWithValue' for return error state
 * 3. 

 */